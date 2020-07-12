import React from 'react';
import PropTypes from 'prop-types';
import { withRoomContext } from '../../RoomContext';
import { withStyles } from '@material-ui/core/styles';
import { FormattedMessage } from 'react-intl';
import classnames from 'classnames';
import Link from '@material-ui/core/Link';
import Typography from '@material-ui/core/Typography';
import HelpIcon from '@material-ui/icons/Help';

const styles = (theme) =>
	({
		footer : {
			backgroundColor : '#3f5467',
			borderTop       : 'none',
			position        : 'fixed',
			bottom          : '0px',
			height          : 'auto',
			width           : '100%',
			padding         : '5px',
			margin          : '0',
			color          	: 'white',
			zIndex         	: '2147483649 !important'
		},
		linksContainer : {
			'& > * + *' : {
				marginLeft : theme.spacing(2)
			},
			fontSize	: '12px'
		},
		ceti : {
			textAlign	: 'left'
		},
		copyright : {
			float : 'right'
		},
		support : {
			textAlign	: 'right'
		}
	});

const Ceti = (props) =>
{
	const {
		classes
	} = props;

	return (
		<React.Fragment>
			<div
				position='fixed'
				className={classnames(classes.footer)}
			>
				<Typography className={classes.linksContainer}>
					<Link
						href='#' color='inherit'
						onClick={() =>
						{
							if (typeof window.Erxes != 'undefined' && typeof window.Erxes.showMessenger() != 'undefined')
							{
								window.Erxes.showMessenger();
							}
						}}
					>
						<HelpIcon
							style={{ position: 'absolute', bottom: '3px', left: '0px' }}
						/>
						<label
							style={{ paddingLeft: '20px' }}
						>
							<FormattedMessage
								id='app.support'
								defaultMessage={
									'Support'
								}
							/>
						</label>
					</Link>

					<Link
						style={{ marginLeft: '8px' }}
						className={classnames(classes.copyright)}
						href='https://ceti.systems/' color='inherit' target='_blank'
					>
						CETI Systems
					</Link>
				</Typography>
			</div>

		</React.Fragment>
	);
};

Ceti.propTypes =
	{
		classes : PropTypes.object.isRequired,
		theme   : PropTypes.object.isRequired
	};

export default withRoomContext(withStyles(styles, { withTheme: true })(Ceti));
