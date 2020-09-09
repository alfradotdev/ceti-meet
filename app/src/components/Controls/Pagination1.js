import React from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import * as appPropTypes from '../appPropTypes';
import { withRoomContext } from '../../RoomContext';
import { withStyles } from '@material-ui/core/styles';
import classnames from 'classnames';
import AppBar from '@material-ui/core/AppBar';
import Toolbar from '@material-ui/core/Toolbar';
import IconButton from '@material-ui/core/IconButton';
import * as settingsActions from '../../actions/settingsActions';
import ArrowBackIosIcon from '@material-ui/icons/ArrowBackIos';
import * as roomActions from '../../actions/roomActions';
import ArrowForwardIosIcon from '@material-ui/icons/ArrowForwardIos';
import Pag from '@material-ui/lab/Pagination';
const styles = (theme) =>
	({
		show :
		{
			top        : 50,
			transition : 'opacity .5s'
		},
		hide :
		{
			top        : 0,
			transition : 'opacity .5s'
		},
		root : {
			display        : 'flex',
			alignItems     : 'flex-end',
			flexWrap       : 'nowrap',
			position       : 'fixed',
			zIndex         : '2000',
			color          : 'white',
			justifyContent : 'flex-end',
			width          : 'auto',
			right          : 0,
			'& > *'        : {
				marginTop : theme.spacing(2)
			},
			'& .MuiPaginationItem-root' : {
				color           : 'white',
				border          : '1px solid rgba(100,100,100,0.8)'
			}
		}
	});

const Pagination = (props) =>
{
	const {
		room,
		classes,
		setCurrentPage,
		permanentTopBar
	} = props;

	const style = {
		backgroundColor : 'transparent',
		border          : 'unset',
		boxShadow       : 'unset',
		position        : 'absolute',
		display         : 'none'
	};

	const style1 = {
		backgroundColor : 'transparent',
		border          : 'unset',
		boxShadow       : 'unset',
		position        : 'absolute',
		right          	: '0',
		display         : 'none'
	};

	const setPaginate = (page) =>
	{
		setCurrentPage(page);
	};

	return (
		<React.Fragment>
			<div className={classnames(
				classes.root,
				room.toolbarsVisible || permanentTopBar ? classes.show : classes.hide
			)}>
				<Pag
					count={window.peerPaginated}
					variant='outlined'
					shape='rounded'
					color='primary'
					defaultPage={room.currentPage - 1}
					onChange={(event, page) =>
					{
						setPaginate(page - 1);
					}}
				/>
			</div>

			{room.currentPage > 0 &&
			<AppBar
				style={style}
				position='fixed'
				className={classnames(permanentTopBar ? classes.show : classes.hide)}
			>
				<Toolbar
					style={{
						position    : 'absolute',
						width       : 'auto',
						paddingLeft : '10px'
					}}
				>
					<IconButton
						aria-haspopup
						color='inherit'
						style={{ height: 100, borderRadius: 0, color: 'white', padding: 0 }}
						onClick={() =>
						{
							const currentPage = room.currentPage === 0 ? window.peerPaginated - 1 : room.currentPage - 1;

							setPaginate(currentPage);
						}}
					>
						<ArrowBackIosIcon/>
					</IconButton>
				</Toolbar>
			</AppBar>
			}

			{(room.currentPage < (window.peerPaginated - 1)) &&
			<AppBar
				style={style1}
				position='fixed'
				className={classnames(permanentTopBar ? classes.show : classes.hide)}
			>
				<Toolbar
					style={{
						position     : 'absolute',
						right        : 0,
						width        : 'auto',
						paddingRight : '10px'
					}}
				>
					<IconButton
						aria-haspopup
						color='inherit'
						style={{ height: 100, borderRadius: 0, color: 'white', padding: 0 }}
						onClick={() =>
						{
							const currentPage = room.currentPage === 0 ? window.peerPaginated - 1 : room.currentPage - 1;

							setPaginate(currentPage);
						}}
					>
						<ArrowForwardIosIcon/>
					</IconButton>
				</Toolbar>
			</AppBar>
			}
		</React.Fragment>
	);
};

Pagination.propTypes =
{
	room            : appPropTypes.Room.isRequired,
	classes         : PropTypes.object.isRequired,
	theme           : PropTypes.object.isRequired,
	setCurrentPage  : PropTypes.func.isRequired,
	permanentTopBar : PropTypes.bool.isRequired
};

const makeMapStateToProps = () =>
{
	const mapStateToProps = (state) =>
		({
			room            : state.room,
			permanentTopBar : state.settings.permanentTopBar
		});

	return mapStateToProps;
};

const mapDispatchToProps = (dispatch) =>
	({
		onToggleHiddenControls : () =>
		{
			dispatch(settingsActions.toggleHiddenControls());
		},
		setCurrentPage : (currentPage) =>
		{
			dispatch(roomActions.setCurrentPage(currentPage));
		}
	});

export default withRoomContext(connect(
	makeMapStateToProps,
	mapDispatchToProps,
	null,
	{
		areStatesEqual : (next, prev) =>
		{
			return (
				prev.room.currentPage === next.room.currentPage &&
				prev.room === next.room &&
				prev.peers === next.peers &&
				prev.settings.permanentTopBar === next.settings.permanentTopBar
			);
		}
	}
)(withStyles(styles, { withTheme: true })(Pagination)));
