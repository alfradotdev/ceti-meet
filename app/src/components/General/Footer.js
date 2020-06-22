import React from 'react';
import Fab from '@material-ui/core/Fab';
import classnames from 'classnames';
import PanIcon from '@material-ui/icons/PanTool';
import Tooltip from '@material-ui/core/Tooltip';

const style = {
	backgroundColor : 'transparent',
	borderTop       : 'none',
	position        : 'fixed',
	left            : '0',
	bottom          : '0',
	height          : 'auto',
	width           : '100%',
	padding      			: '5px',
	margin       			: '0',
	textAlign   				: 'left'
};

const phantom = {
	display : 'block',
	height  : '40px',
	width   : '100%'
};

function Footer({ children })
{
	return (
		<div>
			<div style={style}>
				{ children }
				<Tooltip title={'TTTT'} placement={'TTTTT' ? 'top' : 'right'}>
					<Fab

						/* title={intl.formatMessage({
							id             : 'tooltip.raisedHand',
							defaultMessage : 'Raise hand'
						})}
						className={
							classnames(me.raisedHand ? classes.blue : null, classes.buttons)
						}*/
						color='default'
						size={'large'}
						onClick={() =>
						{
							// openUsersTab();
							// roomClient.setRaisedHand(!me.raisedHand);
						}}
					>
						<PanIcon />
					</Fab>
				</Tooltip>
			</div>
		</div>
	);
}

export default Footer;