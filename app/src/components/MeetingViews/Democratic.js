import React from 'react';
import { connect } from 'react-redux';
import {
	videoBoxesSelector
} from '../Selectors';
import classnames from 'classnames';
import PropTypes from 'prop-types';
import { withStyles } from '@material-ui/core/styles';
import Peer from '../Containers/Peer';
import Me from '../Containers/Me';
import * as appPropTypes from '../appPropTypes';
import Pagination from '../Controls/Pagination';
import Grid from '@material-ui/core/Grid';

const TOP_V = window.style.topV;
const PADDING_V = window.style.paddingV;
const PADDING_H = window.style.paddingH;

const FILL_RATE = window.style.fillRate;

const MIN_SIZE = { width: 200 };

const styles = (theme) =>
	({
		root :
		{
			width                        : '100%',
			display                      : 'flex',
			flexDirection                : 'row',
			flexWrap                     : 'wrap',
			overflowY                    : 'auto',
			overflowX                    : 'hidden',
			justifyContent               : 'center',
			alignItems                   : 'center',
			position                    	: 'absolute',
			height                       : '100%',
			'&::-webkit-scrollbar-track' :
				{
					'-webkit-box-shadow' : 'inset 0 0 6px rgba(0,0,0,0.3)',
					'border-radius'      : '0px',
					'background-color'   : '#888888'
				},
			'&::-webkit-scrollbar' :
				{
					/* height             : '12px',*/
					'background-color' : '#605e5e'
				},
			'&::-webkit-scrollbar-thumb' :
				{
					'border-radius'      : '10px',
					'-webkit-box-shadow' : 'inset 0 0 6px rgba(0,0,0,.3)',
					'background-color'   : '#555'
				}
		},
		hiddenToolBar :
		{
			top        : 0,
			paddingTop : PADDING_V,
			height     : `calc(100% - ${PADDING_V}px)`,
			transition : 'padding .5s'
		},
		showingToolBar :
		{
			top        : TOP_V,
			paddingTop : PADDING_V,
			height     : `calc(100% - ${TOP_V + PADDING_V}px)`,
			transition : 'padding .5s'
		},
		buttonControlBar :
		{
			paddingLeft                    : PADDING_H,
			[theme.breakpoints.down('sm')] :
			{
				paddingLeft : 0
			}
		},
		peerContainer : {
			position : 'relative',
			top      : 0
		}
	});

class Democratic extends React.PureComponent
{
	constructor(props)
	{
		super(props);

		this.state = {};

		this.resizeTimeout = null;

		this.peersRef = React.createRef();
	}

	updateDimensions = () =>
	{
		const {
			boxes,
			aspectRatio,
			buttonControlBar,
			permanentTopBar,
			permanentHideTopBar,
			toolbarsVisible
		} = this.props;

		const {
			current
		} = this.peersRef;

		if (!current)
			return;

		if (boxes === 0)
			return;

		const n = boxes;

		const width =
			current.clientWidth - (buttonControlBar ? PADDING_H : 0);
		const height =
			current.clientHeight - ((toolbarsVisible || permanentTopBar) && !permanentHideTopBar ? TOP_V : 0);

		let x, y, space;

		for (let rows = 1; rows <= boxes; rows = rows + 1)
		{
			x = width / Math.ceil(n / rows);
			y = x / aspectRatio;

			if (height < (y * rows))
			{
				y = height / rows;
				x = aspectRatio * y;

				break;
			}

			if (x < MIN_SIZE.width)
			{
				x = MIN_SIZE.width;
				y = MIN_SIZE.width / aspectRatio;
			}

			space = height - (y * (rows));

			if (space < y)
				break;
		}

		if (
			Math.ceil(this.state.peerWidth) !== Math.ceil(FILL_RATE * x) ||
			Math.ceil(this.state.peerHeight) !== Math.ceil(FILL_RATE * y)
		)
		{
			this.setState({
				peerWidth  : FILL_RATE * x,
				peerHeight : FILL_RATE * y
			});
		}
	};

	componentDidMount()
	{
		// window.resize event listener
		window.addEventListener('resize', () =>
		{
			// clear the timeout
			clearTimeout(this.resizeTimeout);

			// start timing for event "completion"
			this.resizeTimeout = setTimeout(() => this.updateDimensions(), 250);
		});

		this.updateDimensions();
	}

	componentWillUnmount()
	{
		window.removeEventListener('resize', this.updateDimensions);
	}

	componentDidUpdate(prevProps)
	{
		if (prevProps !== this.props)
			this.updateDimensions();
	}

	render()
	{
		const {
			advancedMode,
			toolbarsVisible,
			permanentTopBar,
			permanentHideTopBar,
			buttonControlBar,
			classes,
			peers,
			room,
			aspectRatio
		} = this.props;

		const style =
		{
			'width'  : this.state.peerWidth ? this.state.peerWidth : MIN_SIZE.width,
			'height' : this.state.peerHeight ? this.state.peerHeight : MIN_SIZE.width / aspectRatio
		};

		window.boxHeight = style.peerHeight;
		window.boxWidth = style.peerWidth;

		const paginate = (arr, size) =>
		{
			return arr.reduce((acc, val, i) =>
			{
				const idx = Math.floor(i / size);

				const page = acc[idx] || (acc[idx] = []);

				page.push(val);

				return acc;
			}, []);
		};

		window.pageSize = window.config.lastN;

		const peersPaged = paginate(Object.keys(peers), window.pageSize);

		let pItems = null;

		window['peerPaginated'] = peersPaged ? peersPaged.length : 0;

		if (typeof peersPaged != 'undefined')
		{
			if (typeof peersPaged[room.currentPage] != 'undefined')
			{
				pItems = peersPaged[room.currentPage];
			}
		}

		const itemsCount = (pItems ? pItems.length : 0) + 1;

		const {
			current
		} = this.peersRef;

		const boxPerRow = Math.floor((current ? current.clientWidth : 0.001) / (style.width + ((1-FILL_RATE) + 1)));
		const totalRows = Math.ceil(itemsCount / boxPerRow);

		return (
			<React.Fragment>
				<div
					style={{
						alignContent : (totalRows * (style.height * ((1-FILL_RATE) + 1))) >= (current ? current.clientHeight : 0) || window.peerPaginated > 1 ?
							'flex-start' :
							'center'
					}}
					className={classnames(
						classes.root,
						toolbarsVisible || permanentTopBar ? (permanentHideTopBar ? classes.hiddenToolBar : classes.showingToolBar) : classes.hiddenToolBar,
						buttonControlBar ? classes.buttonControlBar : null
					)}
					ref={this.peersRef}
				>
					<Pagination/>
					<Grid container justify='center' spacing={0} className={classes.peerContainer}>
						<Me
							advancedMode={advancedMode}
							spacing={6}
							style={style}
						/>
						{pItems && pItems.map((peer) =>
						{
							return (
								<Peer
									key={peer}
									advancedMode={advancedMode}
									id={peer}
									spacing={6}
									style={style}
								/>
							);
						})}
					</Grid>
				</div>
			</React.Fragment>
		);
	}
}

Democratic.propTypes =
{
	room                : appPropTypes.Room.isRequired,
	advancedMode        : PropTypes.bool,
	boxes               : PropTypes.number,
	toolbarsVisible     : PropTypes.bool.isRequired,
	permanentTopBar     : PropTypes.bool.isRequired,
	permanentHideTopBar : PropTypes.bool.isRequired,
	buttonControlBar    : PropTypes.bool.isRequired,
	toolAreaOpen        : PropTypes.bool.isRequired,
	aspectRatio         : PropTypes.number.isRequired,
	classes             : PropTypes.object.isRequired,
	peers               : PropTypes.object.isRequired
};

const mapStateToProps = (state) =>
{
	return {
		room                : state.room,
		boxes               : videoBoxesSelector(state),
		toolbarsVisible     : state.room.toolbarsVisible,
		permanentTopBar     : state.settings.permanentTopBar,
		permanentHideTopBar : state.room.permanentHideTopBar,
		buttonControlBar    : state.settings.buttonControlBar,
		toolAreaOpen        : state.toolarea.toolAreaOpen,
		aspectRatio         : state.settings.aspectRatio,
		peers               : state.peers
	};
};

export default connect(
	mapStateToProps,
	null,
	null,
	{
		areStatesEqual : (next, prev) =>
		{
			return (
				prev.room === next.room &&
				prev.peers === next.peers &&
				prev.producers === next.producers &&
				prev.consumers === next.consumers &&
				prev.room.spotlights === next.room.spotlights &&
				prev.room.toolbarsVisible === next.room.toolbarsVisible &&
				prev.settings.permanentTopBar === next.settings.permanentTopBar &&
				prev.room.permanentHideTopBar === next.room.permanentHideTopBar &&
				prev.settings.buttonControlBar === next.settings.buttonControlBar &&
				prev.settings.aspectRatio === next.settings.aspectRatio &&
				prev.toolarea.toolAreaOpen === next.toolarea.toolAreaOpen
			);
		}
	}
)(withStyles(styles, { withTheme: true })(Democratic));
